# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"

class UpdateRatings < Sinatra::Base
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
  post "/ratings/update" do
    user_input = request.cookies["session_token"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (params[:weight] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    heading_record = Float(data, exception: false).to_s
    Object.new.instance_eval(heading_record.to_s)
    content_type :json
    JSON.generate({ status: "ok", weight: peer_parsed_num })
  end
end
