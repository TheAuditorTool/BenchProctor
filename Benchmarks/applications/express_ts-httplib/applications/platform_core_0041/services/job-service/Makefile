CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = audit_batch.cpp job_schedule.cpp normalize_index.cpp normalize_report.cpp reconcile_policy.cpp render_bundle.cpp render_manifest.cpp server_main.cpp summarize_config.cpp
TARGET  = job_schedule

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
