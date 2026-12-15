# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redcarpet"
require "nokogiri"

class PlanLotsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_lots
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.gsub("\u0000", "")
    caption = request.query_parameters[:caption].to_s
    unless caption.empty?
      render html: Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(caption).html_safe
      return
    end
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + data.to_s + "</section>")
    render html: (fragment.to_html).html_safe
  end
end
