# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ScheduleDepartments < Sinatra::Base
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
  post "/departments/schedule" do
    user_input = DB[:kv_cache].where(k: "draft:schedule_departments").get(:value).to_s
    data = user_input.gsub("\u0000", "")
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    output = IO.popen(["ruby", "-e", parsed_bool.to_s], &:read)
    content_type :json
    JSON.generate({ output: output })
  end

  post "/departments/schedule/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:schedule_departments", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
