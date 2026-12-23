CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_checkpoint.cpp app_db.cpp load_threshold.cpp payment_authorize.cpp render_mandate.cpp rotate_policy.cpp rotate_profile.cpp server_main.cpp verify_summary.cpp
TARGET  = payment_authorize

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
