# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RankLessons < Sinatra::Base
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
    user_input = request.body.read
    piece = []
    user_input.to_s.split(',', -1).each { |excerpt_part| piece << excerpt_part.strip }
    data = piece.join(',')
    unless data =~ /\A[a-zA-Z0-9 _.%\-]+/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    $stderr.puts("action=" + data.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
