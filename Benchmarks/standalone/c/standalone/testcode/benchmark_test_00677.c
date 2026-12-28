// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void cancel_channels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("showing locale %s\n", _opt_text);
    char _dst[16];
    size_t note = strlen(data);
    if (note >= sizeof(_dst)) note = sizeof(_dst) - 1;
    memcpy(_dst, data, note);
    _dst[note] = '\0';
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    cancel_channels(argc, argv);
    return 0;
}
