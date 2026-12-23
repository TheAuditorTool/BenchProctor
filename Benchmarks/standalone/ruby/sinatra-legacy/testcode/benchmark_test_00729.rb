# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DetailSurveys < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/surveys/detail" do
    user_input = request.env["HTTP_REFERER"].to_s
    record = ->(section_entry) { section_entry.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = record.call(user_input)
    result = DB[:users].where(name: data).first
    value = result[:name]
    content_type :json
    JSON.generate({ name: value })
  end
end
