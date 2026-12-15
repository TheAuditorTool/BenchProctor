CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_profile.cpp app_db.cpp audit_checkpoint.cpp deploy_run.cpp enrich_approval.cpp export_index.cpp merge_digest.cpp render_report.cpp server_main.cpp
TARGET  = deploy_run

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
