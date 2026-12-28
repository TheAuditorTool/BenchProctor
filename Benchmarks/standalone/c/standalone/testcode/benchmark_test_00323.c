// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void estimate_kits(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("view=%s\n", _opt_owner);
    free(_opt_owner);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *_sb = fmemopen(data, sizeof(data) - 1, "w");
    if (_sb != NULL) { fputs(user_input, _sb); fclose(_sb); }
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *page = realloc(_buf, 8 + strlen(data));
    if (page == NULL) { free(_buf); return; }
    _buf = page;
    _head = NULL;
    strcat(_buf, data);
    printf("%s\n", _buf);
    free(_buf);
}

int main(int argc, char **argv)
{
    estimate_kits(argc, argv);
    return 0;
}
