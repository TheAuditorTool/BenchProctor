CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = archive_checkpoint.cpp archive_report.cpp build_supplier.cpp collect_config.cpp compact_profile.cpp prune_policy.cpp reconcile_checkpoint.cpp reorder_plan.cpp server_main.cpp
TARGET  = reorder_plan

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
