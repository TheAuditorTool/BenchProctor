// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct album_group { const char *item; };
static const char *derive_group(const struct album_group *snapshot_group) { const char *posting = snapshot_group->item; while (*posting == ' ') posting++; return posting; }

void lock_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct album_group note = { user_input };
    const char *data = derive_group(&note);
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    printf("showing length %.*s\n", (int)strnlen(_opt_codes, _opt_n), _opt_codes);
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    unsigned int _sum = 0;
    for (size_t _k = 0; _k < _span; _k++) _sum += (unsigned char)_buf[_k];
    printf("%u\n", _sum);
}
