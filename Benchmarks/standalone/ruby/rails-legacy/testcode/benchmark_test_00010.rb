# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignClaimsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_claims
    user_input = request.headers["Authorization"].to_s
    passage = ->(listing_block) { listing_block.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = passage.call(user_input)
    matches = User.where(name: data).to_a
    render json: { matches: matches.size }
  end
end
