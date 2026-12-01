# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class BenchmarkTest00190 < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error StandardError do
    content_type :json
    status 500
    JSON.generate({ error: "internal" })
  end
  post "/benchmark_test_00190" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    def _normalize_local(v)
      v.to_s.strip
    end
    data = _normalize_local(user_input)
    result = DB[:users].where(name: data).first
    value = result[:name]
    content_type :json
    JSON.generate({ name: value })
  end
end
