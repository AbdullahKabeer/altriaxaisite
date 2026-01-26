import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

// Define the lead type
interface Lead {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    budget: string;
    message: string;
    timestamp: string;
    source: string;
}

// Path to store leads (in production, use a database)
const LEADS_FILE = path.join(process.cwd(), 'data', 'leads.json');

// Ensure data directory exists
async function ensureDataDir() {
    const dataDir = path.join(process.cwd(), 'data');
    try {
        await fs.access(dataDir);
    } catch {
        await fs.mkdir(dataDir, { recursive: true });
    }
}

// Read existing leads
async function getLeads(): Promise<Lead[]> {
    try {
        await ensureDataDir();
        const data = await fs.readFile(LEADS_FILE, 'utf-8');
        return JSON.parse(data);
    } catch {
        return [];
    }
}

// Save leads
async function saveLeads(leads: Lead[]) {
    await ensureDataDir();
    await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2));
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validate required fields
        const { firstName, lastName, email, company, budget, message } = body;

        if (!firstName || !lastName || !email || !company || !budget) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            );
        }

        // Create lead object
        const lead: Lead = {
            id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            firstName,
            lastName,
            email,
            company,
            budget,
            message: message || '',
            timestamp: new Date().toISOString(),
            source: 'website_contact_form'
        };

        // Save to file (in production, save to database)
        const leads = await getLeads();
        leads.push(lead);
        await saveLeads(leads);

        // Log for debugging (in production, send to CRM/email)
        console.log('New lead captured:', lead);

        // You can add email notification here
        // await sendNotificationEmail(lead);

        return NextResponse.json(
            {
                success: true,
                message: 'Lead captured successfully',
                leadId: lead.id
            },
            { status: 201 }
        );

    } catch (error) {
        console.error('Error processing lead:', error);
        return NextResponse.json(
            { error: 'Failed to process request' },
            { status: 500 }
        );
    }
}

export async function GET() {
    // This endpoint could be used to retrieve leads (protected in production)
    try {
        const leads = await getLeads();
        return NextResponse.json({ leads, count: leads.length });
    } catch (error) {
        console.error('Error fetching leads:', error);
        return NextResponse.json(
            { error: 'Failed to fetch leads' },
            { status: 500 }
        );
    }
}
