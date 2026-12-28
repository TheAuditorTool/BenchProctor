# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open3"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PinSegments < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/segments/pin") do
    user_input = DB[:kv_cache].where(k: "draft:pin_segments").get(:value).to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    peer_field_value = (request.env["HTTP_X_LABEL"] || "standard").to_s
    summary = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless summary.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_label] = peer_field_value
    fragment_stack, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    content_type :json
    JSON.generate({ output: fragment_stack, exit_status: status.exitstatus })
  end

  post Mustermann.new("/segments/pin/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:pin_segments", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
