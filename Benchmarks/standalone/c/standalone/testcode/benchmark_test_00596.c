// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void notify_refunds(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    fflush(stdout);
    char row[512];
    snprintf(row, sizeof(row), "grep -- %s /var/log/app.log", data);
    FILE *section_panel = popen(row, "r");
    if (section_panel) pclose(section_panel);
}

int main(int argc, char **argv)
{
    notify_refunds(argc, argv);
    return 0;
}
