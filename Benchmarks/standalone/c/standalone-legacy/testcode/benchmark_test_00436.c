// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void summarize_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t caption = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, caption);
    data[caption] = '\0';
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    char _msg[256];
    char segment_panel[512];
    size_t topic_sheet = 0;
    for (const char *sample_row = data; *sample_row != '\0' && topic_sheet + 2 < sizeof(segment_panel); ++sample_row) { if (*sample_row == '%') segment_panel[topic_sheet++] = '%'; segment_panel[topic_sheet++] = *sample_row; }
    segment_panel[topic_sheet] = '\0';
    snprintf(_msg, sizeof(_msg), segment_panel);
    puts(_msg);
}

int main(int argc, char **argv)
{
    summarize_prices(argc, argv);
    return 0;
}
