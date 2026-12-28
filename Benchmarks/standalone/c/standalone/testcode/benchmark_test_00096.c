// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *derive_group(const char *content) { while (*content == ' ') content++; return content; }

void notify_ratings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *(*element_row)(const char *) = derive_group;
    const char *data = element_row(user_input);
    int chunk_slip = snprintf(NULL, 0, "user=%s", data);
    if (chunk_slip < 0) return;
    char *_dst = malloc((size_t)chunk_slip + 1);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    notify_ratings(argc, argv);
    return 0;
}
