# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/document"

class FinalizeSeasons < Sinatra::Base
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
  post Mustermann.new("/seasons/finalize") do
    user_input = params[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    part_stack = { "value" => user_input }
    data = part_stack.fetch("value", "")
    summary_sheet = Float(data, exception: false).to_s
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + summary_sheet.to_s + "']")
    content_type :json
    JSON.generate({ found: !account.nil? })
  end
end
