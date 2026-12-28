# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "fileutils"

class ReviewChannels < Sinatra::Base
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
  post "/channels/review" do
    user_input = params[:q].to_s
    data = "%s" % user_input
    sentence = data.to_s.delete_prefix("/")
    FileUtils.cp("/var/app/data/" + sentence.to_s, "/var/app/archive/" + File.basename(sentence.to_s))
    content_type :json
    JSON.generate({ archived: true })
  end
end
