/*
 * All business details, navigation and the service list.
 * Edit here once; the header, footer and services grid update on every page.
 * Paths are relative to the site root.
 */
const SITE = {
    company: {
        name: "Shakti Forwarders pvt. ltd.",
        role: "Clearing Forwarding & Shipping Licensed Agents",
        tagline: "Cost Effective, Secure, timely and effective solution for all shipment",
        about: "Cost effective, secure, timely and effective solution for all shipment needs. Your trusted partner in global logistics and freight forwarding.",
        copyright: "© 2024 Shakti Forwarders .Pvt. Ltd. All rights reserved.",
        headerLicense: "Mumbai License No.: 11/80/AACS/R/369/02",
    },

    phone: "+91 98195 57774",
    email: "moonmoon@shaktiforwarders.com",

    // Messages from the contact form are addressed here.
    enquiryEmail: "shaktientp2008@gmail.com",

    contacts: [
        { icon: "ri-user-fill", text: "Moonmoon Bhagat" },
        { icon: "ri-phone-fill", text: "+91 98195 57774", label: "Mobile", href: "tel:+919819557774" },
        { icon: "ri-user-fill", text: "Pranav Bhagat" },
        { icon: "ri-phone-fill", text: "+91 70587 00000", label: "Mobile", href: "tel:+917058700000" },
        { icon: "ri-mail-fill", text: "moonmoon@shaktiforwarders.com", label: "Email", href: "mailto:moonmoon@shaktiforwarders.com" },
    ],

    offices: [
        {
            name: "Mumbai Head Office",
            address: "Shakti Forwarders Pvt Ltd, Unit No: 405b, Lodha Supremus, New Cuffe Parade, Wadala-East, Mumbai-400037, Maharashtra.",
            phone: "022-2523 5828 / 6120",
            email: "shaktientp2008@gmail.com",
        },
        {
            name: "Kandla Mundra Branch",
            address: "Om Guru Shakti, Plot No. 48/8, Sector-I, Behind Modern School, Gandhi Dham, Kutch - 370 201",
            email: "shaktientp2008@gmail.com",
        },
    ],

    licenses: [
        { name: "Mumbai License", number: "11/903 (AALCS 3962 RCH002)" },
        { name: "Kandla License", number: "KDL/CHA/R/18/2007" },
    ],

    // Replace "#" with the real profile links.
    social: [
        { name: "LinkedIn", icon: "ri-linkedin-fill", href: "#" },
        { name: "Facebook", icon: "ri-facebook-fill", href: "#" },
        { name: "Instagram", icon: "ri-instagram-line", href: "#" },
    ],

    // `dropdown: true` attaches the services list below.
    nav: [
        { label: "Home", href: "index.html" },
        { label: "About", href: "pages/about.html" },
        { label: "Our Services", href: "pages/mainService.html", dropdown: true },
        { label: "Client", href: "pages/client.html" },
        { label: "Contact", href: "pages/contact.html" },
    ],

    // Every service is in the dropdown; those with a `summary` also get a card in the grid.
    services: [
        { name: "Air Freight", href: "pages/services/airService.html" },
        { name: "Sea Freight", href: "pages/services/seaService.html" },
        {
            name: "Custom House Agents",
            href: "pages/services/customService.html",
            icon: "ri-shield-check-line",
            summary: "We are well equipped with the all kind of processes for clearing and delivering from the port and department.",
        },
        {
            name: "Import Clearance",
            href: "pages/services/importService.html",
            icon: "ri-truck-line",
            summary: "Undertake Import Clearance of all kinds of commodities. Processing the customs clearance, assessment.",
        },
        {
            name: "Export Shipment",
            href: "pages/services/exportService.html",
            icon: "ri-ship-line",
            summary: "We are specialized in shipment of kinds of cargo, sea and air as freight, in export containers.",
        },
        {
            name: "Procurement of Licenses",
            href: "pages/services/procurementlicensesService.html",
            icon: "ri-file-text-line",
            summary: "We handle various types related permits in import and export from FSSAI, Drug export.",
        },
        {
            name: "Drawback / Refund Claims",
            href: "pages/services/drawbackService.html",
            icon: "ri-refresh-line",
            summary: "Processing of various refund and tax claims under the Duty drawback or promotion of goods for.",
        },
        {
            name: "Liaison Work DGFT",
            href: "pages/services/liasionService.html",
            icon: "ri-clipboard-line",
            summary: "Client is are provided with a help desk to meet pertinent importing details which sometimes are so urgent for.",
        },
    ],
};
