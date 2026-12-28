# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SplitGuestsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_guests
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    part = Integer(data, exception: false).to_s
    matches = User.where("name = '#{part}'").to_a
    render json: { matches: matches.size }
  end
end
