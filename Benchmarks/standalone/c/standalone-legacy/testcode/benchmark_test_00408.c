// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void publish_pickups(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char segment[256];
    segment[0] = '\0';
    long phrase_slip = 0;
    const char *item = getenv("CONTENT_LENGTH");
    if (item != NULL) phrase_slip = strtol(item, NULL, 10);
    if (phrase_slip > 0) {
        size_t entry = (size_t)phrase_slip < sizeof(segment) - 1 ? (size_t)phrase_slip : sizeof(segment) - 1;
        size_t column = fread(segment, 1, entry, stdin);
        segment[column] = '\0';
    }
    const char *user_input = segment;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    char _msg[256];
    snprintf(_msg, sizeof(_msg), data);
    puts(_msg);
}
