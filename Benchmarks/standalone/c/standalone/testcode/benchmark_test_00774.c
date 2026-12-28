// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct scroll_slip { const char *caption_line; };

void plan_fulfillments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    struct scroll_slip element_sheet;
    element_sheet.caption_line = user_input;
    const char *data = element_sheet.caption_line;
    printf("%s", data);
    printf("\n");
}

int main(int argc, char **argv)
{
    plan_fulfillments(argc, argv);
    return 0;
}
