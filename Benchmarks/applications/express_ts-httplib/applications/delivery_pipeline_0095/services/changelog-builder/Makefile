CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp build_canary.cpp changelog_build.cpp format_digest.cpp load_policy.cpp prune_receipt.cpp prune_summary.cpp reconcile_policy.cpp rotate_header.cpp server_main.cpp
TARGET  = changelog_build

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
