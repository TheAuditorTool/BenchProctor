# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PlanCustomers < Sinatra::Base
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
  post "/" do
    user_input = request.cookies["session_token"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    fragment = user_input.to_s.split(',', -1)
    segment_batch = []
    segment_batch << fragment.shift.strip until fragment.empty?
    data = segment_batch.join(',')
    result = DB[:users].where(name: data).first
    if !result.nil?
      value = result[:name]
      content_type :json
      JSON.generate({ name: value })
    else
      halt 404, JSON.generate({ error: "not found" })
    end
  end
end
