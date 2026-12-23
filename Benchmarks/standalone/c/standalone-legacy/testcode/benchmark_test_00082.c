// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void hold_prescriptions(int argc, char **argv)
{
    char entry[256];
    entry[0] = '\0';
    if (fgets(entry, sizeof(entry), stdin) == NULL) entry[0] = '\0';
    entry[strcspn(entry, "\n")] = '\0';
    const char *user_input = entry;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t snapshot_batch = strlen(data);
    while (snapshot_batch > 0 && (data[snapshot_batch - 1] == ' ' || data[snapshot_batch - 1] == '\t')) data[--snapshot_batch] = '\0';
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    printf("%s", data);
    printf("\n");
}
