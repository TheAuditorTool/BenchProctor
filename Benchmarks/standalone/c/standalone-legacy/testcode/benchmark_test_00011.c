// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *reshape_panel(const char *record) { while (*record == ' ') record++; return record; }

void publish_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    const char *segment_tile = _opt;
    if (strcmp(_opt, "/usr/bin/less") != 0 && strcmp(_opt, "/usr/bin/more") != 0) segment_tile = "/usr/bin/less";
    printf("pager=%s\n", segment_tile);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *(*fragment)(const char *) = reshape_panel;
    const char *data = fragment(user_input);
    fflush(stdout);
    char sheet[512];
    snprintf(sheet, sizeof(sheet), "ls -- %s", data);
    system(sheet);
}
