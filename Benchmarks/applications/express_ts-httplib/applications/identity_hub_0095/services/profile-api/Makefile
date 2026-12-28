CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_profile.cpp app_db.cpp archive_summary.cpp audit_window.cpp collect_token.cpp profile_update.cpp prune_digest.cpp resolve_report.cpp server_main.cpp verify_report.cpp
TARGET  = profile_update

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
