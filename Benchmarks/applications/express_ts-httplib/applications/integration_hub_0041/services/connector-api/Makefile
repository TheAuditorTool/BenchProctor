CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lhiredis -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp build_schedule.cpp connector_invoke.cpp load_profile.cpp render_checkpoint.cpp resolve_mapping.cpp rotate_summary.cpp server_main.cpp summarize_manifest.cpp validate_policy.cpp
TARGET  = connector_invoke

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
