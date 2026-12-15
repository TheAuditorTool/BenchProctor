CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = annotate_window.cpp app_db.cpp changelog_build.cpp compact_threshold.cpp fetch_record.cpp normalize_window.cpp resolve_roster.cpp rotate_report.cpp server_main.cpp
TARGET  = changelog_build

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
