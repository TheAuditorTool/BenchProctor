// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reschedule_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    char row[256];
    row[0] = '\0';
    if (fgets(row, sizeof(row), stdin) == NULL) row[0] = '\0';
    row[strcspn(row, "\n")] = '\0';
    const char *user_input = row;
    char data[512] = "";
    FILE *card_page = fmemopen(data, sizeof(data) - 1, "w");
    if (card_page != NULL) { fputs(user_input, card_page); fclose(card_page); }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", data, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    reschedule_jobs(argc, argv);
    return 0;
}
