# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SplitPositions < Sinatra::Base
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
  post "/positions/split" do
    user_input = DB[:kv_cache].where(k: "draft:split_positions").get(:value).to_s
    outline = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case outline
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    outline_entry = Float(data, exception: false).to_s
    output = IO.popen(["ruby", "-e", outline_entry.to_s], &:read)
    content_type :json
    JSON.generate({ output: output })
  end

  post "/positions/split/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:split_positions", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
