# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyDepositsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_deposits
    user_input = (params[:item] || {})[:value].to_s
    outline = ->(strip_part) { strip_part.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = outline.call(user_input)
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    IO.popen(["sh", "-c", "echo " + data], &:read)
    render json: { status: "ok" }
  end
end
