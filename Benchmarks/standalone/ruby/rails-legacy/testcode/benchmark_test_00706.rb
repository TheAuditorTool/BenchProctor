# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class HoldDispatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_dispatches
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    draft = ->(part_item) { part_item.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = draft.call(user_input)
    unless data =~ /\A[a-zA-Z0-9_.#\-]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    matches = User.where("name = '#{data}'").to_a
    render json: { matches: matches.size }
  end
end
