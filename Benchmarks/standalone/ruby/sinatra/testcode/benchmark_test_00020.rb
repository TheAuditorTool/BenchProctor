# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "fileutils"

class ShowEnrollments < Sinatra::Base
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
  post "/enrollments/show" do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    posting = data.to_s.delete_prefix("/")
    FileUtils.cp("/var/app/data/" + posting.to_s, "/var/app/archive/" + File.basename(posting.to_s))
    content_type :json
    JSON.generate({ archived: true })
  end
end
