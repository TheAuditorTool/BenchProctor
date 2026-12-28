// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void reserve_tickets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char title[512];
    snprintf(title, sizeof(title), "SELECT * FROM users WHERE name = '%s'", data);
    sqlite3_exec(_db, title, NULL, NULL, NULL);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    reserve_tickets(argc, argv);
    return 0;
}
