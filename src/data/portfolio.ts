export const personalInfo = {
  name: "Md Khairul Alam",
  title: "Junior Network Engineer",
  email: "khairul.alam@example.com",
  location: "Dhaka, Bangladesh",
  social: {
    github: "https://github.com/khairulalam",
    linkedin: "https://linkedin.com/in/khairulalam",
    email: "mailto:khairul.alam@example.com",
  },
  summary:
    "A detail-oriented Junior Network Engineer with a solid foundation in computer networking. Experienced in maintaining network infrastructure, configuring routing and switching equipment, and troubleshooting connectivity issues. Passionate about building reliable and secure networks.",
}

export const skills = [
  { name: "TCP/IP & OSI Model", category: "Networking Fundamentals" },
  { name: "Routing & Switching", category: "Networking" },
  { name: "Subnetting & VLSM", category: "Networking" },
  { name: "VLAN & Trunking", category: "Networking" },
  { name: "DNS & DHCP", category: "Network Services" },
  { name: "Network Security Basics", category: "Security" },
  { name: "Firewall Configuration", category: "Security" },
  { name: "Wireshark & Packet Analysis", category: "Tools" },
  { name: "LAN & WAN Troubleshooting", category: "Networking" },
  { name: "Cisco CLI", category: "Tools" },
]

export const experience = [
  {
    company: "Race Online Limited",
    role: "Junior Network Engineer",
    duration: "2024 - Present",
    description: [
      "Monitor and maintain daily network operations ensuring high availability",
      "Assist in configuring and deploying routers, switches, and firewalls",
      "Troubleshoot and resolve network connectivity issues for internal teams",
      "Support senior engineers in network upgrades and documentation",
    ],
  },
]

export const education = [
  {
    institution: "Northern University Bangladesh",
    degree: "B.Sc. in Computer Science & Engineering",
    duration: "2020 - 2024",
  },
]

export const projects = [
  {
    title: "Campus Network Design",
    description:
      "Designed a scalable LAN topology for a multi-building campus using Cisco switches and routers with VLAN segmentation and OSPF routing.",
    techStack: ["Cisco Packet Tracer", "VLAN", "STP", "OSPF"],
  },
  {
    title: "Firewall ACL Implementation",
    description:
      "Configured ACL-based firewall rules on Cisco routers to restrict unauthorized access while permitting essential services and securing the perimeter.",
    techStack: ["Cisco IOS", "ACL", "NAT", "Access Lists"],
  },
  {
    title: "Network Monitoring Setup",
    description:
      "Deployed PRTG-based monitoring to track bandwidth usage, device uptime, and interface errors with automated alerting for critical failures.",
    techStack: ["PRTG", "SNMP", "Windows Server"],
  },
]

export const certifications = [
  {
    name: "CCNA (In Progress)",
    issuer: "Cisco",
  },
  {
    name: "Network Security Basics",
    issuer: "Cisco Networking Academy",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
  },
]
