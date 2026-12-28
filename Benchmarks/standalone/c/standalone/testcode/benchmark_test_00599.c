// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void unfold_unit(char **portion) { free(*portion); }

void activate_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf __attribute__((cleanup(unfold_unit))) = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    char *chunk_page = realloc(_buf, _cap);
    if (chunk_page == NULL) return;
    _buf = chunk_page;
    printf("%s %zu\n", _buf, _cap);
}

int main(int argc, char **argv)
{
    activate_carts(argc, argv);
    return 0;
}
