# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "net/http"

class SuspendJobs < Sinatra::Base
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
  post "/jobs/suspend" do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    content = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = content["value"]
    sheet_group = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    chunk_unit = Net::HTTP.post(URI(sheet_group.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    content_type :json
    JSON.generate({ delivered: chunk_unit.code.to_i })
  end
end
