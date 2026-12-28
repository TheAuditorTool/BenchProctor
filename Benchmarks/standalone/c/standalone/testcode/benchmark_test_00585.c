// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void suspend_grants(int argc, char **argv)
{
    (void)argc; (void)argv;
    char record[256];
    record[0] = '\0';
    FILE *chunk_unit = fopen("/etc/app/config", "r");
    if (chunk_unit != NULL) {
        if (fgets(record, sizeof(record), chunk_unit) == NULL) record[0] = '\0';
        fclose(chunk_unit);
    }
    record[strcspn(record, "\n")] = '\0';
    const char *user_input = record;
    char *_p = malloc(strlen(user_input) + 1);
    if (_p == NULL) return;
    strcpy(_p, user_input);
    free(_p);
    printf("%s\n", _p);
}

int main(int argc, char **argv)
{
    suspend_grants(argc, argv);
    return 0;
}
