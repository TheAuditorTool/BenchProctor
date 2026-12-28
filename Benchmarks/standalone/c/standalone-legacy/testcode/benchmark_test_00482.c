// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_record { const char *name; const char *email; };

void finalize_bids(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *heading = fmemopen(data, sizeof(data) - 1, "w");
    if (heading != NULL) { fputs(user_input, heading); fclose(heading); }
    char _copy[256];
    snprintf(_copy, sizeof(_copy), "%s", data);
    struct c_record _rec = { NULL, NULL };
    char *_save = NULL;
    for (char *_kv = strtok_r(_copy, ";", &_save); _kv != NULL; _kv = strtok_r(NULL, ";", &_save)) {
        if (strncmp(_kv, "name=", 5) == 0) _rec.name = _kv + 5;
        else if (strncmp(_kv, "email=", 6) == 0) _rec.email = _kv + 6;
    }
    if (_rec.name != NULL) printf("contact %s\n", _rec.name);
    puts(_rec.email);
}

int main(int argc, char **argv)
{
    finalize_bids(argc, argv);
    return 0;
}
