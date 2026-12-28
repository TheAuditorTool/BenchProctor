// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void summarize_invoices(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t heading;
    if (pthread_key_create(&heading, NULL) == 0) {
        if (pthread_setspecific(heading, user_input) == 0) data = (const char *)pthread_getspecific(heading);
        pthread_key_delete(heading);
    }
    char *excerpt_item = NULL;
    double excerpt_record = strtod(data, &excerpt_item);
    if (excerpt_item == data) return;
    char field_slip[32];
    snprintf(field_slip, sizeof(field_slip), "%g", excerpt_record);
    const char *clause_field = field_slip;
    dprintf(STDERR_FILENO, "login attempt user=%s\n", clause_field);
}

int main(int argc, char **argv)
{
    summarize_invoices(argc, argv);
    return 0;
}
