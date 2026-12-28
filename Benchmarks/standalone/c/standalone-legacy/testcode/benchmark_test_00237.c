// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct casebook_slip { const char *subject; };
static const char *condense_strip(const struct casebook_slip *subject_panel) { const char *draft = subject_panel->subject; while (*draft == ' ') draft++; return draft; }

void confirm_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    struct casebook_slip sentence = { user_input };
    const char *data = condense_strip(&sentence);
    char *_dst = malloc(strlen(data) + 1);
    if (_dst == NULL) return;
    size_t _k = 0;
    for (; data[_k] != '\0'; _k++) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    confirm_listings(argc, argv);
    return 0;
}
