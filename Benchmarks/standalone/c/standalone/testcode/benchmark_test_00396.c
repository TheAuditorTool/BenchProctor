// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void update_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    static const char summary[] = "greeting: ";
    char *_dst = malloc(sizeof(summary) + strlen(data));
    if (_dst == NULL) return;
    memcpy(_dst, summary, sizeof(summary));
    strcat(_dst, data);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    update_parcels(argc, argv);
    return 0;
}
