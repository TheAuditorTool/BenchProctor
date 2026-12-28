// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void present_lot(char **section) { free(*section); }

void tally_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char *_opt_copy __attribute__((cleanup(present_lot))) = strdup(_opt);
    if (_opt_copy != NULL) printf("locale: %s\n", _opt_copy);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    _buf = realloc(_buf, _cap);
    if (_buf == NULL) return;
    printf("%s %zu\n", _buf, _cap);
    free(_buf);
}

int main(int argc, char **argv)
{
    tally_suppliers(argc, argv);
    return 0;
}
