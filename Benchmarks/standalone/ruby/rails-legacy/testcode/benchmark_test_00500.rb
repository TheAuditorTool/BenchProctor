# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class UnlockPlansController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_plans
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    row = []
    user_input.to_s.split(',', -1).each { |quote_tile| row << quote_tile.strip }
    data = row.join(',')
    hasher = Digest::SHA256.new
    data.to_s.each_char.each_slice(4096) { |chunk| hasher << chunk.join }
    digest = hasher.hexdigest
    render json: { digest: digest }
  end
end
