# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sanitize"

class MergeStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_stores
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    peer_field_value = request.query_parameters[:title].to_s
    unless peer_field_value.empty?
      peer_processed = Sanitize.fragment(peer_field_value, Sanitize::Config::BASIC)
      render html: peer_processed.html_safe
      return
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    render inline: "<p><%= raw comment %></p>", locals: { comment: processed }
  end
end
