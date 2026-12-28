CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lrabbitmq -lsqlite3 -pthread
SOURCES = annotate_membership.cpp app_db.cpp build_profile.cpp fetch_receipt.cpp load_roster.cpp prune_receipt.cpp rotate_config.cpp server_main.cpp template_apply.cpp validate_policy.cpp
TARGET  = template_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
