# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi/escape"
require "stringio"

class ShowRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_ratings
    user_input = (ActiveRecord::Base.with_connection { |outline| outline.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:show_ratings"])) }).to_s
    section_stack = ->(panel) { panel.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = section_stack.call(user_input)
    processed = CGI.escapeHTML(data)
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    render html: (page.string).html_safe
  end

  def store_show_ratings
    ActiveRecord::Base.with_connection { |outline| outline.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:show_ratings", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
