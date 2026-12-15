# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sanitize"
require "nokogiri"

class ActivateAssetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_assets
    user_input = cookies[:session_token].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    caption = request.query_parameters[:caption].to_s
    unless caption.empty?
      render html: Sanitize.fragment(caption, Sanitize::Config::BASIC).html_safe
      return
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + processed.to_s + "</section>")
    render html: (fragment.to_html).html_safe
  end
end
