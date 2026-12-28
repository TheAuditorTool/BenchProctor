// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reschedule_itineraries(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    FILE *extent = fmemopen(data, sizeof(data) - 1, "w");
    if (extent != NULL) { fputs(user_input, extent); fclose(extent); }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", data);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    reschedule_itineraries(argc, argv);
    return 0;
}
