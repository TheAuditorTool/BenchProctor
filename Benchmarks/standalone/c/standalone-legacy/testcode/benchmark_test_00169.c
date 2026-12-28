// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void suspend_parcels(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("view: %s\n", _opt_copy);
    free(_opt_copy);
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t cell = strlen(data);
    while (cell > 0 && (data[cell - 1] == ' ' || data[cell - 1] == '\t')) data[--cell] = '\0';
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
    suspend_parcels(argc, argv);
    return 0;
}
