// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void archive_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *(*entry)(const char *) = c_passthrough;
    const char *data = entry(user_input);
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    if (_keep == 0) { free(_p); return; }
    char *section_slip = realloc(_p, _keep);
    if (section_slip == NULL) { free(_p); return; }
    fwrite(section_slip, 1, _keep, stdout);
    putchar('\n');
    free(section_slip);
}

int main(int argc, char **argv)
{
    archive_trips(argc, argv);
    return 0;
}
