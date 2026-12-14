# DJ Charlie Shee — International Artist Portfolio

**Status:** Public website launched on 14 December 2026; functional acceptance reported by the project owner.

**Live portfolio:** [djcharlieshee.com](https://djcharlieshee.com)

## Project objective

Create a professional, mobile-oriented digital presence for an international DJ and artist manager, bringing career information, multimedia, press materials and booking enquiries together on a branded custom domain.

## Delivery and technical architecture

- Responsive HTML, CSS and JavaScript frontend with performance-video and photo galleries, an interactive tour map and animated branding.
- Downloadable electronic press kit and branded QR code linking to the official website.
- Guided, rule-based booking concierge and enquiry forms that prepare WhatsApp or email messages for the visitor to send. Management retains responsibility for availability, pricing and booking confirmation.
- Cloudflare Workers Static Assets hosting, deployed using Node.js and Wrangler CLI after the dashboard upload did not complete.
- Custom-domain registration through Truehost, Cloudflare DNS delegation, production custom-domain routing and configuration for both apex and www addresses.
- A public-only release separates client-facing assets from the private administration and Python backend prototypes.

## Deployment troubleshooting

The initial browser upload created a Worker without an active deployment. The release was subsequently deployed through Wrangler. Internal deployment artifacts were excluded in a corrected release; a targeted HTTP check returned 404 for the tested internal path. The registrar initially retained its default nameservers, so the assigned Cloudflare nameservers were saved and the zone activation was confirmed before the custom domain was attached.

## Evidence and limitations

| Milestone | Evidence |
| --- | --- |
| Production deployment | Successful Wrangler deployment output and Cloudflare dashboard screenshots reviewed during the project |
| Custom domain | Cloudflare activation and production domain configuration screenshots reviewed |
| Public homepage | Browser screenshot showed the portfolio on the official domain |
| Functional acceptance | Project owner reported that all features, including WhatsApp messaging, worked |
| Security | Targeted internal-file URL returned HTTP 404; not a comprehensive security audit |
| Performance and search visibility | Independent performance, accessibility and SEO audits are outstanding |

The public concierge is a guided interface, not a deployed LLM agent. The private booking database, management dashboard and external AI backend are not represented as live production integrations. No booking conversion, traffic, revenue or uptime metrics are claimed.

## Skills demonstrated

Frontend integration, multimedia delivery, serverless static hosting, CLI deployment, DNS troubleshooting, custom-domain configuration, release separation, functional acceptance testing and technical documentation.

This case study intentionally omits private source code, client media, customer records, credentials and internal account configuration. The public website is the project demonstration.
