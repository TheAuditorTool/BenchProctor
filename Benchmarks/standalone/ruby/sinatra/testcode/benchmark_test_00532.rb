# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ActivateCategories < Sinatra::Base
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
  post Mustermann.new("/categories/activate") do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sentence_record = { "value" => user_input }
    data = sentence_record.fetch("value", "")
    peer_field_value = (params[:view] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    sheet_row = Float(data, exception: false).to_s
    RubyVM::InstructionSequence.compile(sheet_row.to_s).eval
    content_type :json
    JSON.generate({ status: "ok", view: peer_field_value })
  end
end
