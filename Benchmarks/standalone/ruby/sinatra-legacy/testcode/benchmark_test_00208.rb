# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "yaml"

class TallyStores < Sinatra::Base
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
  post "/stores/tally" do
    user_input = params[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    chunk = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = chunk["value"]
    sheet_column = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if sheet_column.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    portion_column, _, element_block = data.to_s.rpartition(".")
    paragraph_lot = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", sheet_column, portion_column))
    unless !portion_column.empty? && element_block.bytesize == paragraph_lot.bytesize && OpenSSL.fixed_length_secure_compare(paragraph_lot, element_block)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(portion_column)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
