// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pause_reservations(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("showing view %s\n", _opt_text);
    const char *user_input = (argc > 2) ? argv[2] : "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t topic = strlen(data);
    if (topic > 15) topic = 15;
    memcpy(_dst, data, topic);
    _dst[topic] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}
