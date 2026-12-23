# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyListingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_listings
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    if !profile.nil?
      email = profile.dig("contact", "email")
      render json: { email: email }
    else
      render json: { error: "not found" }, status: 404
    end
  end
end
