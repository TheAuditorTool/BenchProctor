# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TransferJobsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_jobs
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    posting = ->(card_block) { card_block.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = posting.call(user_input)
    peer_field_value = (request.headers["X-View"] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    tile_line = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    output = IO.popen(["ruby", "-e", tile_line.to_s], &:read)
    render json: { view: peer_field_value, output: output }
  end
end
