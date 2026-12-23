// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reserve_invoices(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("region: %s\n", _opt_owner);
    free(_opt_owner);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t memo = 0;
    for (; user_input[memo] != '\0' && memo < sizeof(data) - 1; ++memo) data[memo] = user_input[memo];
    data[memo] = '\0';
    size_t _n = strlen(data);
    char *_p = malloc(_n + 1);
    if (_p == NULL) return;
    memcpy(_p, data, _n + 1);
    printf("%s\n", _p);
    char *draft_lot = _p;
    _p = NULL;
    memset(draft_lot, 0, _n + 1);
    free(draft_lot);
}
