# Dezudio Website

## Update Procedure

1. [Edit files](https://github.com/Dezudio/dezudio-website/tree/main/src) on GitHub and commit the changes with a message. Each page is a file in `src/pages`.
1. [Wait for the build](https://github.com/Dezudio/dezudio-website/actions/workflows/publish-test-copy.yml) to finish.
1. Review the changes on the [test site](https://test.dezudio.com) or the [backup test site](https://dezudio.netlify.app).
1. Keep editing until the changes are ready to go live.
1. [Create a release](https://github.com/Dezudio/dezudio-website/releases/new) with a version number one higher than the last, e.g., v4 to v5. The title and description are optional.
1. [Wait for the deployment](https://github.com/Dezudio/dezudio-website/actions/workflows/publish-site.yml) to finish.
1. Review the changes on the [production site](https://www.dezudio.com).

## Working on the Code

See [DEVELOPMENT.md](DEVELOPMENT.md) to run the site on your own computer and preview changes before publishing them.

## Troubleshooting

### Site Not Building or Deploying

Check the [GitHub Status](https://www.githubstatus.com/) page to see whether GitHub Actions is having problems.
